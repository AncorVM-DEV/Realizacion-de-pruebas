import { render, screen } from "@testing-library/react";
import FormUsuario from "../components/FormUsuario";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, beforeEach } from 'vitest';

describe('FormUsuario componente', () => {

    let button;
    let textField;
    let header;

    beforeEach(() => {
        render(<FormUsuario />);
        button = screen.getByRole('button', { name: /submit/i });
        // Using getByRole('textbox') is more standard, but code has role="input" on TextField (which applies to the div wrapper usually, let's use standard assumption or fallback)
        // The component has role="input" explicitly on TextField. Mui TextField renders an input.
        // Let's try to get by role input if possible, or fall back to label/placeholder.
        // The provided code shows `role="input"` on the TextField component.
        // However, standard accessible role for text input is 'textbox'. 
        // Let's find by label "Nombre" to be safe and robust.
        textField = screen.getByLabelText(/nombre/i);
        header = screen.getByRole('heading', { level: 2 });
    });

    it('comprueba que se renderiza el botón', () => {
        expect(button).toBeInTheDocument();
    });

    it('comprueba que se renderiza el campo de texto', () => {
        expect(textField).toBeInTheDocument();
    });

    it('comprueba que se renderiza la cabecera de nivel 2', () => {
        expect(header).toBeInTheDocument();
    });

    it('comprueba que cuando el usuario escribe su nombre y pica el botón se borra su nombre', async () => {
        const user = userEvent.setup();

        // 2. Simular que el usuario borra el campo de texto (clear)
        await user.clear(textField);

        // 3. Simular que el usuario escribe algo (type)
        await user.type(textField, 'Ancor');
        expect(textField).toHaveValue('Ancor');

        // 4. Simular que el usuario pica el botón (click)
        await user.click(button);

        // Verification: Check if it's cleared
        expect(textField).toHaveValue('');
    });
});
