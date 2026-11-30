import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';
import ImportDropzone from './ImportDropzone';

describe('ImportDropzone', () => {
    test('hands a file chosen through the browser dialog to the flow', () => {
        const onPick = vi.fn();
        render(<ImportDropzone label="Issues file" onPick={onPick} />);
        const file = new File(['title'], 'a.csv');

        fireEvent.change(screen.getByLabelText('Issues file'), {
            target: { files: [file] },
        });

        expect(onPick).toHaveBeenCalledWith(file);
    });

    test('opens the dialog on click', () => {
        render(<ImportDropzone label="Issues file" onPick={vi.fn()} />);
        const click = vi.spyOn(screen.getByLabelText('Issues file'), 'click');

        fireEvent.click(screen.getByRole('button'));

        expect(click).toHaveBeenCalled();
    });

    test('reacts to a drag and takes the dropped file', () => {
        const onPick = vi.fn();
        render(<ImportDropzone label="Issues file" onPick={onPick} />);
        const zone = screen.getByRole('button');
        const file = new File(['title'], 'a.csv');

        fireEvent.dragOver(zone);
        expect(screen.getByText('Let go to read the file')).toBeInTheDocument();

        fireEvent.dragLeave(zone);
        expect(
            screen.getByText('Drop a file here, or click to browse'),
        ).toBeInTheDocument();

        fireEvent.drop(zone, { dataTransfer: { files: [file] } });
        expect(onPick).toHaveBeenCalledWith(file);
    });

    test('ignores a drop without a file', () => {
        const onPick = vi.fn();
        render(<ImportDropzone label="Issues file" onPick={onPick} />);

        fireEvent.drop(screen.getByRole('button'), {
            dataTransfer: { files: [] },
        });

        expect(onPick).not.toHaveBeenCalled();
    });
});
