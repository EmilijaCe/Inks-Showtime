import Button from '@mui/material/Button';

export default function DeleteModal({ text, onConfirm, onCancel }) {
    return (
        <div className="modal-overlay">
            <div className="modal" role="dialog" aria-modal="true">
                <p>
                    {text}
                </p>
                <div className="modal-actions">
                    <Button type="button" color="pink" variant="contained" className="secondary-button" onClick={onCancel}>
                        Cancel
                    </Button>
                    <Button type="button" color="darkpinkwhitetext" variant="contained" className="danger-button" onClick={onConfirm}>
                        Delete
                    </Button>
                </div>
            </div>
        </div>
    );
}