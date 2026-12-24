
import Modal from "./Modal";
import Button from "./Button";

interface DocumentPreviewProps {
  fileName: string;
  onClose: () => void;
}

export default function DocumentPreview({ fileName, onClose }: DocumentPreviewProps) {
  return (
    <Modal onClose={onClose} width="max-w-2xl">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <div>
          <p className="font-semibold">{fileName}</p>
          <p className="text-xs text-muted">240 KB · uploaded by student</p>
        </div>
        <Button variant="secondary" onClick={onClose}>✕ Close</Button>
      </div>
      <div className="bg-brand-tint/60 p-6">
        <div className="mx-auto h-72 max-w-sm rounded-md border border-line bg-white p-8 shadow-sm">
          <p className="mb-4 font-display text-lg font-bold">{fileName.replace(/\.[^.]+$/, "")}</p>
          {[100, 80, 100, 60, 100, 90, 50].map((w, i) => (
            <div key={i} className="mb-3 h-2 rounded bg-[#E6DAD6]" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
      <div className="flex justify-end gap-3 px-6 py-4">
        <Button variant="secondary">Download</Button>
        <Button onClick={onClose}>Close</Button>
      </div>
    </Modal>
  );
}
