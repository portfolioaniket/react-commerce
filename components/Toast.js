const Toast = ({ toasts, removeToast }) => {
  return (
    <div className="fixed z-30  top-1 left-[50%] flex flex-col gap-2">
      {toasts.map((toast, id) => (
        <div
          className={`flex text-white rounded items-center p-2 gap-4 justify-between ${toast.type == "error" ? "bg-red-700" : "bg-green-800"}`}
          key={id}
        >
          <p>{toast.message}</p>
          <p className="cursor-pointer" onClick={() => removeToast(toast.id)}>
            X
          </p>
        </div>
      ))}
    </div>
  );
};

export default Toast;
