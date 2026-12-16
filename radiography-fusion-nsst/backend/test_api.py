import requests
import cv2
import numpy as np

# 1. Create two dummy "radiography" images
img1 = np.zeros((256, 256), dtype=np.uint8)
# Create a bright circle in left for img1
cv2.circle(img1, (100, 128), 50, 200, -1)
# Add noise to img1
noise = np.random.normal(0, 15, img1.shape).astype(np.uint8)
img1 = cv2.add(img1, noise)

img2 = np.zeros((256, 256), dtype=np.uint8)
# Create a bright circle in right for img2
cv2.circle(img2, (156, 128), 50, 200, -1)
# Add noise to img2
noise = np.random.normal(0, 5, img2.shape).astype(np.uint8)
img2 = cv2.add(img2, noise)

cv2.imwrite("test_img1.jpg", img1)
cv2.imwrite("test_img2.jpg", img2)

# 2. Test the API
url = "http://localhost:8000/api/fuse"
files = {
    'image1': open('test_img1.jpg', 'rb'),
    'image2': open('test_img2.jpg', 'rb')
}

print("Sending request to backend...")
response = requests.post(url, files=files)

print("Status Code:", response.status_code)
if response.status_code == 200:
    data = response.json()
    print("Success! Metrics:", data['metrics'])
else:
    print("Failed API request. Body:", response.text)
