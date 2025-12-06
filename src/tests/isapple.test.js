import isapple from '../helper/isapple';
import { describe, it, expect } from 'vitest';

describe('isapple', () => {
    it('debe devolver un resultado de tipo boolean', () => {
        const result = isapple('manzana');
        expect(typeof result).toBe('boolean');
    });

    it('debe devolver true si entra la string manzana', () => {
        const result = isapple('manzana');
        expect(result).toBe(true);
    });

    it('debe devolver false si entra una string que no sea manzana', () => {
        const result = isapple('pera');
        expect(result).toBe(false);
    });
});
