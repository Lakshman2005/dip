import os
import cv2
import torch
from torch.utils.data import Dataset, DataLoader
import numpy as np
from PIL import Image
from torchvision import transforms

class MedicalDataset(Dataset):
    """
    Custom Dataset for CT and MRI image pairs.
    Assumes matching filenames in CT/ and MRI/ folders.
    """
    def __init__(self, root_dir, transform=None):
        self.root_dir = root_dir
        self.ct_paths = []
        self.mri_paths = []
        
        # Walk through directories to find CT and MRI pairs
        for root, dirs, files in os.walk(root_dir):
            if 'CT' in dirs and 'MRI' in dirs:
                ct_folder = os.path.join(root, 'CT')
                mri_folder = os.path.join(root, 'MRI')
                
                ct_files = sorted(os.listdir(ct_folder))
                mri_files = sorted(os.listdir(mri_folder))
                
                # Match files in these specific folders
                common = [f for f in ct_files if f in mri_files]
                for f in common:
                    self.ct_paths.append(os.path.join(ct_folder, f))
                    self.mri_paths.append(os.path.join(mri_folder, f))
        
        self.transform = transform if transform else transforms.Compose([
            transforms.Grayscale(num_output_channels=1),
            transforms.Resize((256, 256)),
            transforms.ToTensor(),
        ])

    def __len__(self):
        return len(self.ct_paths)

    def __getitem__(self, idx):
        ct_path = self.ct_paths[idx]
        mri_path = self.mri_paths[idx]
        
        ct_img = Image.open(ct_path).convert('L')
        mri_img = Image.open(mri_path).convert('L')
        
        if self.transform:
            ct_img = self.transform(ct_img)
            mri_img = self.transform(mri_img)
            
        return ct_img, mri_img

def get_dataloader(root_dir, batch_size=8, shuffle=True):
    dataset = MedicalDataset(root_dir)
    return DataLoader(dataset, batch_size=batch_size, shuffle=shuffle)
