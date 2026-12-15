import Button from '@mui/material/Button';

export default function AlertModal({ text, onConfirm }) {
    return (
        <div className="modal-overlay">
            <div className="modal" role="dialog" aria-modal="true">
                <p>
                    {text}
                </p>
                <div className="modal-actions">
                    <Button type="button" color="darkpinkwhitetext" variant="contained" className="danger-button" onClick={onConfirm}>
                        Close
                    </Button>
                </div>
            </div>
        </div>
    );
}