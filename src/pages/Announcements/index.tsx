import workProgress from "../../assets/work-progress.png";

export default function UnderConstruction() {
    return (
        <>
            {/* Image */}
            <div
                style={{
                    width: "100%",
                    maxWidth: "clamp(280px, 60vw, 380px)",
                    aspectRatio: "1 / 1",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 2.5rem",
                }}
            >
                <img
                    alt="En construcción"
                    src={workProgress}
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        filter: "drop-shadow(0 1px 1px rgba(0, 0, 0, 0.05))",
                        userSelect: "none",
                    }}
                />
            </div>

            {/* Bilingual captions */}
            <div
                style={{
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "1.5rem",
                    textAlign: "center",
                }}
            >
                {/* Spanish */}
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.25rem",
                    }}
                >
                    <h1
                        style={{
                            margin: 0,
                            fontSize: "clamp(1.25rem, 4vw, 1.5rem)",
                            fontWeight: 600,
                            letterSpacing: "-0.025em",
                            color: "#010102",
                        }}
                    >
                        Trabajo en progreso.
                    </h1>
                    <p
                        style={{
                            margin: 0,
                            fontSize: "1rem",
                            fontWeight: 400,
                            color: "#46464a",
                        }}
                    >
                        Vuelve a visitarnos más tarde.
                    </p>
                </div>

                {/* Separator */}
                <div
                    aria-hidden="true"
                    style={{
                        width: "6rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "0.5rem",
                    }}
                >
                    <span
                        style={{
                            width: "2rem",
                            height: "1px",
                            background: "rgba(199, 198, 202, 0.6)",
                        }}
                    />
                    <span
                        style={{
                            width: "0.375rem",
                            height: "0.375rem",
                            borderRadius: "9999px",
                            background: "#715b26",
                        }}
                    />
                    <span
                        style={{
                            width: "2rem",
                            height: "1px",
                            background: "rgba(199, 198, 202, 0.6)",
                        }}
                    />
                </div>

                {/* English */}
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.125rem",
                    }}
                >
                    <h2
                        style={{
                            margin: 0,
                            fontSize: "clamp(1rem, 3.5vw, 1.125rem)",
                            fontWeight: 500,
                            color: "#010102",
                        }}
                    >
                        Work in progress.
                    </h2>
                    <p
                        style={{
                            margin: 0,
                            fontSize: "0.875rem",
                            fontWeight: 400,
                            color: "#77767b",
                            marginBottom: "3rem",
                        }}
                    >
                        Check it out later.
                    </p>
                </div>
            </div>
        </>
    );
}
