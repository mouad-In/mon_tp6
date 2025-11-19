function MoodSelector(props) {
  return (
    <div style={{
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "wrap"
    }}>
      {props.moods.map((m) => (
        <button
          key={m.value}
          style={{
            background: m.color,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "10px 20px",
            margin: "5px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "16px"
          }}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}

export default MoodSelector;
