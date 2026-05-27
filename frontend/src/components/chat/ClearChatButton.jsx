import { memo, useState } from "react";
import { Trash2 } from "lucide-react";
import Button from "../ui/Button";
import Modal from "../ui/Modal";

function ClearChatButton({ onClear }) {
  const [isConfirming, setIsConfirming] = useState(false);

  return (
    <>
      <Button
        aria-label="Clear chat"
        className="text-red-500 hover:text-red-600 dark:text-red-300"
        onClick={() => setIsConfirming(true)}
        size="icon"
        title="Clear chat"
        variant="ghost"
      >
        <Trash2 size={17} aria-hidden="true" />
      </Button>

      <Modal
        confirmLabel="Clear"
        isOpen={isConfirming}
        onClose={() => setIsConfirming(false)}
        onConfirm={() => {
          onClear();
          setIsConfirming(false);
        }}
        title="Clear conversation?"
      >
        This resets Kodee's current chat history and saved support category.
      </Modal>
    </>
  );
}

export default memo(ClearChatButton);
