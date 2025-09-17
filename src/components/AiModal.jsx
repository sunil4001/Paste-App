import { Dialog } from "@headlessui/react";

const AiModal = ({ isOpen, onClose, aiTitle, aiContent, onAccept }) => {
  
  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="mx-auto max-w-lg rounded bg-white p-6 shadow-lg">
          <Dialog.Title className="text-xl font-bold mb-4">
            Summary
          </Dialog.Title>

          <div className="space-y-2">
            <div>
              <h3 className="font-semibold">Title</h3>
              <p className="border rounded p-2">{aiTitle}</p>
            </div>
            <div>
              <h3 className="font-semibold">Content</h3>
              <p className="border rounded p-2 whitespace-pre-wrap">
                {aiContent}
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6">

            {/* <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            >
              Reject
            </button>
            <button
              onClick={onAccept}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Accept & Save
            </button> */}

          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
};

export default AiModal;
