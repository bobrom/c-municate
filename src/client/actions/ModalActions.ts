import { show, hide } from "redux-modal";
import store from "../redux/store";

export const hideAllModals = async () => {
  const { dispatch } = store;
  const { modal } = store.getState();

  for (let modalKey in modal) {
    await dispatch(hide(modalKey));
  }
};

export const toggleModal = async (modalName:string) => {
  const { dispatch } = store;
  const { modal } = store.getState();

  await hideAllModals();

  if (!modal[modalName] || !modal[modalName].show) {
    dispatch(show(modalName));
  }
};

export const showModal = async (modalName:string, modalParams = {}) => {
  const { dispatch } = store;
    await dispatch(show(modalName, modalParams));
};

export const hideModal = async (modalName:string) => {
    const { dispatch } = store;
      await dispatch(hide(modalName));
  };
