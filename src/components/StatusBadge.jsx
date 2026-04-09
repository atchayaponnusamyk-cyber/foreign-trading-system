const StatusBadge = ({ status }) => {
  const styles = {
    PENDING: { background: "#FEF3C7", color: "#92400E", border: "1px solid #FCD34D" },
    APPROVED: { background: "#D1FAE5", color: "#065F46", border: "1px solid #6EE7B7" },
    REJECTED: { background: "#FEE2E2", color: "#991B1B", border: "1px solid #FCA5A5" },
    CANCELLED: { background: "#F1F5F9", color: "#475569", border: "1px solid #CBD5E1" },
  };

  const style = styles[status] || styles.PENDING;

  return (
    <span style={{
      ...style,
      padding: "4px 12px",
      borderRadius: "20px",
      fontSize: "12px",
      fontWeight: "600",
    }}>
      {status}
    </span>
  );
};

export default StatusBadge;