import React, { createContext, useContext, useState } from 'react';
import InquiryModal from '../components/common/InquiryModal';

const ModalContext = createContext();

export const ModalProvider = ({ children }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalPrefill, setModalPrefill] = useState(null);

    const openModal = (prefill = null) => {
        setModalPrefill(prefill && typeof prefill === 'object' && prefill.productName ? prefill : null);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setModalPrefill(null);
    };

    return (
        <ModalContext.Provider value={{ isModalOpen, openModal, closeModal, modalPrefill }}>
            {children}
            <InquiryModal isOpen={isModalOpen} onClose={closeModal} prefill={modalPrefill} />
        </ModalContext.Provider>
    );
};

export const useModal = () => {
    const context = useContext(ModalContext);
    if (!context) {
        throw new Error('useModal must be used within a ModalProvider');
    }
    return context;
};
