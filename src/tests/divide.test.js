import divide from '../helper/divide';
import { describe, it, expect } from 'vitest';

describe('divide', () => {
    it('debe devolver un número', () => {
        const result = divide(10, 2);
        expect(typeof result).toBe('number');
    });

    it('debe devolver null si alguno de los argumentos es un string', () => {
        const result = divide(10, 'hola');
        expect(result).toBe(null);
    });

    it('debe realizar la división de 10 y 2 correctamente', () => {
        const result = divide(10, 2);
        expect(result).toBe(5);
    });

    it('debe realizar la división de 10 y 4 correctamente', () => {
        const result = divide(10, 4);
        expect(result).toBe(2.5);
    });

    it('debe devolver null si se divide por 0', () => {
        const result = divide(10, 0);
        expect(result).toBe(null);
    });
});
