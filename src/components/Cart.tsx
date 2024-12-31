import {Button, Typography} from "@mui/material";
import {useCart} from "../hooks/useCart";
import PaymentIcon from '@mui/icons-material/Payment';
import DeleteIcon from '@mui/icons-material/Delete';

export const Cart = () => {
    const {cart, removeFromCart} = useCart();

    const total = cart.reduce(
        (sum, game) => sum + parseFloat(game.price.replace("$", "")),
        0
    );

    const handleProceedToPayment = () => {
        alert("Proceeding to payment..."); // Replace this with actual navigation or payment integration
    };

    return (
        <div style={{
            display: "flex", flexDirection: "column", height: "100%", boxSizing: "border-box",
            padding: "10px",
        }}>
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
                                boxShadow: "0 2px 5px rgba(0,0,0,0.2)",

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
                                endIcon={<DeleteIcon/>}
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
                        padding: "20px 10px",
                        borderTop: "1px solid #ddd",
                        backgroundColor: "#fff",
                        borderRadius: "10px",
                        boxShadow: "0 -2px 5px rgba(0,0,0,0.2)",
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
                        endIcon={<PaymentIcon/>}
                        fullWidth
                        onClick={handleProceedToPayment} // Trigger payment flow
                        style={{
                            padding: "12px",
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
