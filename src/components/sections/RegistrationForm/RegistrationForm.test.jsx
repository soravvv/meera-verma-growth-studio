import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ERROR_MESSAGES } from '../../../features/registration/validation';
import RegistrationForm from './RegistrationForm';

const fillValidForm = async (user) => {
  await user.type(screen.getByLabelText('Full name'), 'Asha Rao');
  await user.type(screen.getByLabelText('Email address'), 'asha@example.com');
  await user.selectOptions(screen.getByLabelText('Program'), 'Career Growth');
  await user.click(screen.getByLabelText('I consent to being contacted'));
};

describe('RegistrationForm', () => {
  it('blocks an empty submission, shows linked errors and focuses the first field', async () => {
    const user = userEvent.setup();
    render(<RegistrationForm />);

    await user.click(screen.getByRole('button', { name: 'Submit interest' }));

    const name = screen.getByLabelText('Full name');
    expect(name).toHaveFocus();
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(name).toHaveAccessibleDescription(ERROR_MESSAGES.fullNameRequired);
    expect(screen.getByLabelText('Email address')).toHaveAccessibleDescription(
      ERROR_MESSAGES.emailRequired,
    );
    expect(screen.getByLabelText('Program')).toHaveAccessibleDescription(
      ERROR_MESSAGES.programRequired,
    );
    expect(screen.getByLabelText('I consent to being contacted')).toHaveAccessibleDescription(
      ERROR_MESSAGES.consentRequired,
    );
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('clears an error as soon as the field is fixed', async () => {
    const user = userEvent.setup();
    render(<RegistrationForm />);

    await user.click(screen.getByRole('button', { name: 'Submit interest' }));
    await user.type(screen.getByLabelText('Full name'), 'Asha');

    expect(screen.getByLabelText('Full name')).toHaveAttribute('aria-invalid', 'false');
  });

  it('shows a local confirmation, clears personal data and sends no request', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(() => {
      throw new Error('fetch must not be called');
    });
    const user = userEvent.setup();
    render(<RegistrationForm />);

    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: 'Submit interest' }));

    const confirmation = screen.getByRole('status');
    expect(confirmation).toHaveFocus();
    expect(confirmation).toHaveTextContent('Career Growth');
    expect(confirmation).not.toHaveTextContent('Asha');
    expect(fetchSpy).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: 'Register another person' }));
    expect(screen.getByLabelText('Full name')).toHaveValue('');
    expect(screen.getByLabelText('Email address')).toHaveValue('');

    fetchSpy.mockRestore();
  });
});
