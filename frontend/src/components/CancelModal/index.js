import API_BASE_URL from '../../config';
import Popup from 'reactjs-popup';
import 'reactjs-popup/dist/index.css';
import Cookies from "js-cookie";
import { IoClose } from "react-icons/io5";

const CancelModal = ({ bookingId, onRefresh }) => {
  const handleCancel = async (close) => {
    try {
      const token = Cookies.get("smartserve_token");
      const response = await fetch(`${API_BASE_URL}/bookings/cancel/${bookingId}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        onRefresh(); 
        close();
      } else {
        const errorData = await response.json();
        alert(errorData.message || "Failed to cancel booking");
      }
    } catch (error) {
      console.error("Cancellation Error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <Popup
      modal
      trigger={<button className="cancel-btn">Cancel</button>}
      overlayStyle={{ background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
    >
      {close => (
        <div className="modal-content">
          <button className="close-x" onClick={close} aria-label="Close">
            <IoClose />
          </button>
          
          <div className="modal-body">
            <h3 className="modal-title">Cancel Booking?</h3>
            <p className="modal-description">Are you sure you want to cancel this service? This action cannot be undone.</p>
            
            <div className="modal-actions">
              <button className="no-btn" onClick={close}>
                No, Keep it
              </button>
              <button className="yes-btn" onClick={() => handleCancel(close)}>
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </Popup>
  );
};

export default CancelModal;