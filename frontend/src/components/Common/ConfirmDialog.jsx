import Modal from './Modal';
import Button from './Button';
import './ConfirmDialog.css';

export default function ConfirmDialog({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isDangerous = false
}) {
  return (
    <Modal isOpen={isOpen} onClose={onCancel} title={title} size="sm">
      <p className="confirm-message">{message}</p>
      <div className="confirm-actions">
        <Button
          onClick={onCancel}
          variant="secondary"
        >
          {cancelText}
        </Button>
        <Button
          onClick={onConfirm}
          variant={isDangerous ? 'danger' : 'primary'}
        >
          {confirmText}
        </Button>
      </div>
    </Modal>
  );
}
