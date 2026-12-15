import Button from '@mui/material/Button';

export default function ReloginModal({ onConfirm }) {
    return (
        <div className="modal-overlay">
            <div className="modal" role="dialog" aria-modal="true">
                <p>
                    You need to relogin to continue using this website
                </p>
                <div className="modal-actions">
                    <Button type="button" color="darkpinkwhitetext" variant="contained" className="danger-button" onClick={onConfirm}>
                        Relogin
                    </Button>
                </div>
            </div>
        </div>
    );
}