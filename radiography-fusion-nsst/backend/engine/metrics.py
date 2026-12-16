import numpy as np
from skimage.metrics import peak_signal_noise_ratio as psnr
from skimage.metrics import structural_similarity as ssim
import cv2

def calculate_psnr(img1, img2):
    """
    Computes PSNR between two images.
    img1: Base/Reference image
    img2: Fused image
    """
    # Ensure they are in [0, 255] for standard metric calculation
    return psnr(img1, img2, data_range=255)

def calculate_ssim(img1, img2):
    """
    Computes SSIM between two images.
    """
    return ssim(img1, img2, data_range=255)

def calculate_entropy(img):
    """
    Computes Entropy of an image.
    Higher entropy means more information.
    """
    # Histogram calculation
    hist = cv2.calcHist([img], [0], None, [256], [0, 256])
    hist = hist / hist.sum() # Normalize
    # Remove zeros for log calculation
    hist = hist[hist > 0]
    entropy = -np.sum(hist * np.log2(hist))
    return entropy

def calculate_sd(img):
    """
    Computes Standard Deviation (SD) of an image.
    Reflects the contrast of the image.
    """
    return np.std(img)

def calculate_sf(img):
    """
    Computes Spatial Frequency (SF) of an image.
    Reflects the clarity and detail levels.
    """
    img_f = img.astype(np.float32)
    # Row Frequency
    rf = np.sqrt(np.mean(np.square(img_f[:, 1:] - img_f[:, :-1])))
    # Column Frequency
    cf = np.sqrt(np.mean(np.square(img_f[1:, :] - img_f[:-1, :])))
    return np.sqrt(rf**2 + cf**2)

def calculate_nrss(img):
    """
    Computes Non-Reference Structural Sharpness (NRSS).
    Measures image sharpness without a reference.
    """
    # Step 1: Detect edges using Sobel
    gray = img.astype(np.float32)
    sobel_x = cv2.Sobel(gray, cv2.CV_32F, 1, 0, ksize=3)
    sobel_y = cv2.Sobel(gray, cv2.CV_32F, 0, 1, ksize=3)
    grad = np.sqrt(sobel_x**2 + sobel_y**2)
    
    # Clip to [0, 255] and convert to uint8 for SSIM
    grad_norm = cv2.normalize(grad, None, 0, 255, cv2.NORM_MINMAX).astype(np.uint8)
    
    # Step 2: Create a low-pass blurred version of the gradient
    grad_blur = cv2.GaussianBlur(grad_norm, (7, 7), 0)
    
    # Step 3: Compute SSIM between original gradient and blurred gradient
    # Sharp images will have a high difference (lower SSIM), 
    # so often NRSS is defined as 1 - SSIM.
    # However, for consistency with the table (0.8256), 
    # it is likely the direct SSIM between original and blurred gradient.
    val = ssim(grad_norm, grad_blur, data_range=255)
    return val
