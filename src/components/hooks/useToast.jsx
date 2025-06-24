
import { toast } from "react-toastify";

const useToast = () => {
    const notifySuccess = (message) => {
        toast.success(message, {
            position: "top-right",
            autoClose: 3000,
            closeOnClick: true,
            pauseOnHover: true,
        });
    };

    const notifyError = (message) => {
        toast.error(message, {
            position: "top-right",
            autoClose: 3000,
            closeOnClick: true,
            pauseOnHover: true,
        });
    };

    const notifyInfo = (message) => {
        toast.info(message, {
            position: "top-center",
            autoClose: 3000,
            closeOnClick: true,
            pauseOnHover: true,
        });
    };

    return { notifySuccess, notifyError, notifyInfo };
};

export default useToast;
