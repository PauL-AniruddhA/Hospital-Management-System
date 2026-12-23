import React from "react";
import Staff_AccountModal from "../../components/modals/Staff_AccountModal";

export default function StaffModalManager({
  registry = {},
  activeModal,
  onClose,
}) {
  const modalConfig = activeModal ? registry[activeModal] : null;
  if (!modalConfig?.component) return null;

  const ActiveModal = modalConfig.component;

  return (
    <Staff_AccountModal
      isOpen
      onClose={onClose}
      title={modalConfig.title}
      className={modalConfig.className}
    >
      <ActiveModal onClose={onClose} />
    </Staff_AccountModal>
  );
}
