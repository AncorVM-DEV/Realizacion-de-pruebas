import { render, screen } from "@testing-library/react";
import TextBox2 from "../components/TextBox2";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, beforeEach } from 'vitest';

describe('TextBox2 componente', () => {

    let box;
    let button;

    beforeEach(() => {
        render(<TextBox2 />);
        box = screen.getByRole('caja', { name: 'es una caja' });
        button = screen.getByRole('button', { name: 'Pulsa para modificar el color del texto' });
    });

    it('se renderiza la caja', () => {
        expect(box).toBeInTheDocument();
    });

    it('se renderiza el botón', () => {
        expect(button).toBeInTheDocument();
    });

    it('se realiza correctamente la interacción con el usuario al picar el botón', async () => {
        const user = userEvent.setup();

        // Initial color check
        expect(box).toHaveStyle({
            color: 'rgb(255, 192, 203)'
        });

        // Click button
        await user.click(button);

        // Check color change to black
        expect(box).toHaveStyle({
            color: 'rgb(0, 0, 0)'
        });

        // Click again to toggle back
        await user.click(button);
        expect(box).toHaveStyle({
            color: 'rgb(255, 192, 203)'
        });
    });
});
