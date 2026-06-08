const BlockCountry = ({ countryData }) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        padding: "20px",
        textAlign: "center",
      }}
      className="font-['moretext']"
    >
      <div
        style={{
          padding: "40px",
          maxWidth: "500px",
          backgroundСolor: "rgba(30 30 30 / 20%)",
          backdropFilter: "blur(10px)",
        }}
      >
        <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>
          Сервис недоступен
        </h1>
        <h2 style={{ fontSize: "18px", marginBottom: "20px" }}>
          Сервис не работает на территории Российской Федерации
        </h2>
        {countryData && (
          <div style={{ marginTop: "20px" }}>
            <p
              style={{
                fontSize: "14px",
                marginBottom: "10px",
              }}
            >
              Ваша страна: {countryData.country} ({countryData.country_code})
            </p>
            <p style={{ fontSize: "14px", color: "#ccc" }}>
              IP: {countryData.ip} | Город: {countryData.city}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlockCountry;
