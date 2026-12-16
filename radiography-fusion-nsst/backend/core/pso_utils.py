import numpy as np

class Particle:
    def __init__(self, dim):
        self.position = np.random.uniform(0, 1, dim)
        self.velocity = np.random.uniform(-0.1, 0.1, dim)
        self.best_position = np.copy(self.position)
        self.best_value = -np.inf

def optimize_fusion_weights(band1, band2, iterations=5, particles_count=10):
    """
    Finds optimal weights (w1, w2) to fuse two high-frequency bands.
    Target: Maximize local variance/energy as a proxy for detail preservation.
    """
    dim = 2 # w1, w2
    particles = [Particle(dim) for _ in range(particles_count)]
    global_best_pos = np.array([0.5, 0.5])
    global_best_val = -np.inf

    def fitness(weights):
        w1, w2 = weights
        # Normalize weights to sum to 1 to avoid brightness explosion
        total = w1 + w2
        if total == 0: return -1e9
        w1, w2 = w1/total, w2/total
        
        fused = w1 * band1 + w2 * band2
        # Use Variance as the fitness metric (fast and correlates with detail/entropy)
        return np.var(fused)

    # Simple PSO Loop
    c1, c2, w = 1.5, 1.5, 0.7 # coefficients
    
    for _ in range(iterations):
        for p in particles:
            val = fitness(p.position)
            if val > p.best_value:
                p.best_value = val
                p.best_position = np.copy(p.position)
            
            if val > global_best_val:
                global_best_val = val
                global_best_pos = np.copy(p.position)
        
        for p in particles:
            r1, r2 = np.random.rand(dim), np.random.rand(dim)
            p.velocity = (w * p.velocity + 
                          c1 * r1 * (p.best_position - p.position) + 
                          c2 * r2 * (global_best_pos - p.position))
            p.position = np.clip(p.position + p.velocity, 0, 1)

    # Normalize final weights
    final_w = global_best_pos / np.sum(global_best_pos)
    return final_w
