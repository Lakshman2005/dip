import torch
import cv2
import numpy as np
from .model import FusionNet
from torchvision import transforms
from PIL import Image
import os

def fuse_images_dl(img1_path, img2_path, model_path=None):
    if model_path is None:
        model_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), "models", "model.pth")
    
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    
    # Load Model
    model = FusionNet().to(device)
    model.load_state_dict(torch.load(model_path, map_location=device))
    model.eval()
    
    # Preprocess
    transform = transforms.Compose([
        transforms.Grayscale(num_output_channels=1),
        transforms.Resize((256, 256)),
        transforms.ToTensor(),
    ])
    
    img1 = Image.open(img1_path).convert('L')
    img2 = Image.open(img2_path).convert('L')
    
    x1 = transform(img1).unsqueeze(0).to(device)
    x2 = transform(img2).unsqueeze(0).to(device)
    
    # Inference
    with torch.no_grad():
        fused_tensor = model(x1, x2)
    
    # Post-process
    fused_img = fused_tensor.squeeze().cpu().numpy()
    fused_img = (fused_img * 255).astype(np.uint8)
    
    # For metric calculation, return original-sized inputs resized to 256
    img1_np = np.array(img1.resize((256, 256)))
    img2_np = np.array(img2.resize((256, 256)))
    
    return fused_img, img1_np, img2_np

if __name__ == "__main__":
    # Example usage
    import sys
    if len(sys.argv) > 2:
        out, _, _ = fuse_images_dl(sys.argv[1], sys.argv[2])
        cv2.imwrite("fused_output.jpg", out)
        print("Fused image saved as fused_output.jpg")
    else:
        print("Usage: python inference.py <path_to_ct> <path_to_mri>")
