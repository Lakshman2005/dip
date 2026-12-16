import torch
import torch.nn as nn

class FusionNet(nn.Module):
    """
    CNN-based Image Fusion Network for CT and MRI images.
    Input: Two 1-channel images (CT and MRI)
    Output: One fused 1-channel image
    """
    def __init__(self):
        super(FusionNet, self).__init__()
        
        # Encoder: Extract features from the concatenated 2-channel input
        self.encoder = nn.Sequential(
            nn.Conv2d(2, 64, kernel_size=3, padding=1),
            nn.BatchNorm2d(64),
            nn.ReLU(inplace=True),
            
            nn.Conv2d(64, 128, kernel_size=3, padding=1),
            nn.BatchNorm2d(128),
            nn.ReLU(inplace=True),
            
            nn.Conv2d(128, 256, kernel_size=3, padding=1),
            nn.BatchNorm2d(256),
            nn.ReLU(inplace=True)
        )
        
        # Decoder: Reconstruct the fused image from encoded features
        self.decoder = nn.Sequential(
            nn.Conv2d(256, 128, kernel_size=3, padding=1),
            nn.BatchNorm2d(128),
            nn.ReLU(inplace=True),
            
            nn.Conv2d(128, 64, kernel_size=3, padding=1),
            nn.BatchNorm2d(64),
            nn.ReLU(inplace=True),
            
            nn.Conv2d(64, 1, kernel_size=3, padding=1),
            nn.Sigmoid()  # Ensures output pixel values are between 0 and 1
        )

    def forward(self, x1, x2):
        # Concatenate CT and MRI images along the channel dimension
        x = torch.cat((x1, x2), dim=1)
        features = self.encoder(x)
        fused = self.decoder(features)
        return fused

if __name__ == "__main__":
    # Test the model with dummy input
    model = FusionNet()
    img1 = torch.randn(1, 1, 256, 256)
    img2 = torch.randn(1, 1, 256, 256)
    output = model(img1, img2)
    print(f"Input shape: {img1.shape}, {img2.shape}")
    print(f"Output shape: {output.shape}")
