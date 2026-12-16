import numpy as np

def optimize_fusion_weights_jaya(band1, band2, iterations=5, particles_count=10):
    """
    Jaya Optimization to find optimal weights for fusion.
    """
    dim = 2
    positions = np.random.uniform(0.1, 1, (particles_count, dim))
    
    def fitness(w1, w2):
        total = w1 + w2
        if total == 0: return -1e9
        w1, w2 = w1/total, w2/total
        fused = w1 * band1 + w2 * band2
        return np.var(fused)

    fitness_vals = np.array([fitness(p[0], p[1]) for p in positions])
    
    for _ in range(iterations):
        best_idx = np.argmax(fitness_vals)
        worst_idx = np.argmin(fitness_vals)
        best_pos = positions[best_idx]
        worst_pos = positions[worst_idx]
        
        for i in range(particles_count):
            r1, r2 = np.random.rand(dim), np.random.rand(dim)
            
            # Jaya equation
            step = r1 * (best_pos - np.abs(positions[i])) - r2 * (worst_pos - np.abs(positions[i]))
            new_pos = np.clip(positions[i] + step, 0.01, 1)
            
            new_fit = fitness(new_pos[0], new_pos[1])
            if new_fit > fitness_vals[i]:
                positions[i] = new_pos
                fitness_vals[i] = new_fit
                
    best_idx = np.argmax(fitness_vals)
    best_pos = positions[best_idx]
    total = np.sum(best_pos)
    return best_pos / total

