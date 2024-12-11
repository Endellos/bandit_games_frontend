import React from "react";
import {Button, Typography} from "@mui/material";
import {useCart} from "../hooks/useCart";

export const Cart: React.FC = () => {
    const {cart, removeFromCart} = useCart();

    const total = cart.reduce(
        (sum, game) => sum + parseFloat(game.price.replace("$", "")),
        0
    );

    const handleProceedToPayment = () => {
        alert("Proceeding to payment..."); // Replace this with actual navigation or payment integration
    };

    return (
        <div style={{display: "flex", flexDirection: "column", height: "100%"}}>
            <Typography
                variant="h4"
                style={{
                    marginBottom: "20px",
                    textAlign: "center",
                    fontWeight: "bold",
                }}
            >
                Cart
            </Typography>

            {cart.length === 0 ? (
                <Typography
                    variant="body1"
                    style={{textAlign: "center", marginTop: "50px"}}
                >
                    Your cart is empty
                </Typography>
            ) : (
                <div style={{flex: 1, overflowY: "auto", marginBottom: "20px"}}>
                    {cart.map((game) => (
                        <div
                            key={game.id}
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginBottom: "15px",
                                padding: "10px",
                                border: "1px solid #ddd",
                                borderRadius: "5px",
                                backgroundColor: "#fff",
                            }}
                        >
                            <div>
                                <Typography variant="h6">{game.name}</Typography>
                                <Typography variant="body2">{game.price}</Typography>
                            </div>
                            <Button
                                variant="outlined"
                                color="error"
                                size="small"
                                onClick={() => removeFromCart(game.id)}
                            >
                                Remove
                            </Button>
                        </div>
                    ))}
                </div>
            )}

            {cart.length > 0 && (
                <div
                    style={{
                        padding: "10px",
                        borderTop: "1px solid #ddd",
                        backgroundColor: "#fff",
                    }}
                >
                    <Typography
                        variant="h5"
                        style={{
                            textAlign: "center",
                            fontWeight: "bold",
                            marginBottom: "20px",
                        }}
                    >
                        Total: ${total.toFixed(2)}
                    </Typography>

                    <Button
                        variant="contained"
                        color="primary"
                        fullWidth
                        onClick={handleProceedToPayment} // Trigger payment flow
                        style={{
                            padding: "10px",
                            fontSize: "16px",
                            fontWeight: "bold",
                            borderRadius: "8px",
                        }}
                    >
                        Proceed to Payment
                    </Button>
                </div>
            )}
        </div>
    );
};
