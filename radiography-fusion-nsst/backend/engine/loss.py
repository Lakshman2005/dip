import torch
import torch.nn as nn
import torch.nn.functional as F
from pytorch_msssim import ssim

class FusionLoss(nn.Module):
    """
    Unsupervised loss function for image fusion.
    Combines SSIM, MSE, and Gradient loss to preserve structure, intensity, and edges.
    """
    def __init__(self):
        super(FusionLoss, self).__init__()
        self.mse_loss = nn.MSELoss()

    def gradient(self, x):
        """
        Calculates the image gradient using Sobel operators for edge preservation.
        """
        # Sobel kernels
        kernel_x = torch.tensor([[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]], dtype=torch.float32).unsqueeze(0).unsqueeze(0).to(x.device)
        kernel_y = torch.tensor([[-1, -2, -1], [0, 0, 0], [1, 2, 1]], dtype=torch.float32).unsqueeze(0).unsqueeze(0).to(x.device)
        
        grad_x = F.conv2d(x, kernel_x, padding=1)
        grad_y = F.conv2d(x, kernel_y, padding=1)
        
        return torch.abs(grad_x) + torch.abs(grad_y)

    def forward(self, fused, ct, mri):
        # 1. SSIM Loss: Structural Similarity (Higher is better, so loss is 1 - average_ssim)
        # We aim to keep structural info from both CT (bone) and MRI (soft tissue).
        ssim_ct = ssim(fused, ct, data_range=1.0, size_average=True)
        ssim_mri = ssim(fused, mri, data_range=1.0, size_average=True)
        loss_ssim = 1 - 0.5 * (ssim_ct + ssim_mri)
        
        # 2. MSE Loss: Global Intensity Consistency
        # Typically, fused images should retain the salient intensities.
        # We use the pixel-wise maximum as a simple but effective unsupervised target.
        target_intensity = torch.max(ct, mri)
        loss_mse = self.mse_loss(fused, target_intensity)
        
        # 3. Gradient Loss: Edge preservation (High-frequency details)
        grad_fused = self.gradient(fused)
        grad_ct = self.gradient(ct)
        grad_mri = self.gradient(mri)
        
        # Target gradient is the max gradient between the two sources
        grad_target = torch.max(grad_ct, grad_mri)
        loss_grad = self.mse_loss(grad_fused, grad_target)
        
        # Weighted combination
        # SSIM is the primary driver for structural integrity.
        # MSE and Gradient losses are scaled to be comparable in magnitude.
        total_loss = loss_ssim + 20 * loss_mse + 20 * loss_grad
        
        return total_loss, loss_ssim, loss_mse, loss_grad
