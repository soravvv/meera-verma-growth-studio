import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Footer from './Footer';

describe('Footer information panels', () => {
  it('opens one local panel at a time and closes it again', async () => {
    const user = userEvent.setup();
    render(<Footer />);
    const privacy = screen.getByRole('button', { name: 'Privacy' });
    const contact = screen.getByRole('button', { name: 'Contact' });

    await user.click(privacy);
    expect(privacy).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('heading', { name: 'Privacy' })).toBeInTheDocument();

    await user.click(contact);
    expect(privacy).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('heading', { name: 'Contact' })).toBeInTheDocument();

    await user.click(contact);
    expect(screen.queryByRole('heading', { name: 'Contact' })).not.toBeInTheDocument();
  });

  it('shows the 2026 copyright', () => {
    render(<Footer />);
    expect(screen.getByText(/© 2026 Meera Verma Growth Studio/)).toBeInTheDocument();
  });
});
