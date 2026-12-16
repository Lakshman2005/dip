import cv2
import numpy as np
from skimage.metrics import structural_similarity as ssim
import math

def calculate_psnr(img1, img2):
    """
    Calculate Peak Signal-to-Noise Ratio (PSNR) between two images.
    Using img1 as the baseline reference, though usually PSNR requires a ground truth.
    In image fusion, PSNR can be evaluated against one of the sources or an average.
    """
    mse = np.mean((img1 - img2) ** 2)
    if mse == 0:
        return 100.0
    
    # Radiography images are mostly uint8 (0-255)
    max_pixel = 255.0
    psnr_val = 20 * math.log10(max_pixel / math.sqrt(mse))
    return psnr_val

def calculate_ssim(img1, img2):
    """
    Calculate Structural Similarity Index (SSIM).
    """
    score, _ = ssim(img1, img2, full=True)
    return score

def calculate_entropy(image):
    """
    Calculate Image Entropy (IE), a measure of information richness.
    """
    # Calculate histogram
    hist = cv2.calcHist([image], [0], None, [256], [0, 256])
    hist = hist.ravel() / hist.sum()
    
    # Calculate entropy
    entropy = -np.sum([p * np.log2(p) for p in hist if p > 0])
    return entropy
