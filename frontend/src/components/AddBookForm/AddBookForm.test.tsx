import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { resetBooksForTests } from '../../store/books'

import { AddBookForm } from './AddBookForm'

beforeEach(() => resetBooksForTests())

describe('AddBookForm', () => {
  it('adds book via form', async () => {
    const onAdded = jest.fn()

    render(<AddBookForm onAdded={onAdded} />)
    await userEvent.type(screen.getByLabelText('Название'), '1984')
    await userEvent.type(screen.getByLabelText('Автор'), 'Оруэлл')
    await userEvent.selectOptions(screen.getByLabelText('Жанр'), 'classic')
    await userEvent.click(screen.getByText('Сохранить'))
    expect(onAdded).toHaveBeenCalled()
  })

  it('shows duplicate error', async () => {
    render(<AddBookForm />)
    await userEvent.type(screen.getByLabelText('Название'), '1984')
    await userEvent.type(screen.getByLabelText('Автор'), 'Оруэлл')
    await userEvent.click(screen.getByText('Сохранить'))
    await userEvent.type(screen.getByLabelText('Название'), '1984')
    await userEvent.type(screen.getByLabelText('Автор'), 'Оруэлл')
    await userEvent.click(screen.getByText('Сохранить'))
    expect(await screen.findByRole('alert')).toHaveTextContent('уже есть')
  })

  it('requires title and author', async () => {
    render(<AddBookForm />)
    await userEvent.click(screen.getByText('Сохранить'))
    expect(await screen.findByRole('alert')).toHaveTextContent('Заполните')
  })

  it('changes status and genre selects', async () => {
    render(<AddBookForm />)
    await userEvent.selectOptions(screen.getByLabelText('Статус'), 'done')
    await userEvent.selectOptions(screen.getByLabelText('Жанр'), 'science')
    await userEvent.type(screen.getByLabelText('Название'), 'X')
    await userEvent.type(screen.getByLabelText('Автор'), 'Y')
    await userEvent.click(screen.getByText('Сохранить'))

    expect(screen.queryByRole('alert')).toBeNull()
  })
})