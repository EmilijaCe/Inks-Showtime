export default function DeleteModal({ title, text, onConfirm, onCancel }) {
    return (
        <div className="modal-overlay">
            <div className="modal" role="dialog" aria-modal="true">
                <h2>{title}</h2>
                <p>
                    {text}
                </p>
                <div className="modal-actions">
                    <button type="button" className="secondary-button" onClick={onCancel}>
                        Cancel
                    </button>
                    <button type="button" className="danger-button" onClick={onConfirm}>
                        Delete
                    </button>
                </div>
            </div>
        </div>
    )
}