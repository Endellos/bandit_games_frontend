import {Alert, Box, Button, Paper, Snackbar, Typography} from "@mui/material";
import {useCart} from "../hooks/useCart";
import {CartItem} from "../context/CartContext";
import PaymentIcon from '@mui/icons-material/Payment';
import {useState} from 'react';
import {loadStripe} from '@stripe/stripe-js';
import {Elements} from '@stripe/react-stripe-js';
import {StripePaymentForm} from "./StripePaymentForm.tsx";
import {useNavigate} from 'react-router-dom';


// Initialize stripe outside of component to avoid recreating it
const stripePromise = loadStripe('pk_test_51QeB1CAVidmKrgyT2qgZEVku91jGawIw3yLsG5e97q7c4BeqS3y1v4kCoXKU64JBYuFLETQ767dcMILBGpUM2Psp00DruV2fT3');

// Using CartItem type from context

export const Cart = () => {
    const {cart, removeFromCart, clearCart} = useCart();
    const [isPaymentOpen, setIsPaymentOpen] = useState(false);
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const navigate = useNavigate();

    const total = cart.reduce(
        (sum, game) => sum + parseFloat(game.price.replace("$", "")),
        0
    );

    const handlePaymentSuccess = () => {
        clearCart?.();
        setSnackbarOpen(true); // Show the snackbar
    };

    // Handle closing of the snackbar and navigate to My Games page
    const handleSnackbarClose = (_event?: React.SyntheticEvent | Event, reason?: string) => {
        if (reason === 'clickaway') {
            return; // Prevent closing if the user clicks away
        }
        setSnackbarOpen(false);
        navigate('/my-games'); // Redirect to My Games page
    };

    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                height: "100%",
                boxSizing: "border-box",
                p: 1.25,
                bgcolor: "background.default"
            }}
        >
            {cart.length === 0 ? (
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        height: "100%"
                    }}
                >
                    <Typography variant="h6" color="text.secondary">
                        Your cart is empty
                    </Typography>
                </Box>
            ) : (
                <>
                    <Box sx={{flex: 1, overflowY: "auto", mb: 2}}>
                        {(cart as CartItem[]).map((game) => (
                            <Paper
                                key={game.id}
                                elevation={2}
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    mb: 2,
                                    p: 1.25,
                                    borderRadius: 1
                                }}
                            >
                                <Box>
                                    <Typography variant="h6">
                                        {game.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {game.price}
                                    </Typography>
                                </Box>
                                <Button
                                    variant="outlined"
                                    color="error"
                                    size="small"
                                    onClick={() => removeFromCart?.(game.id)}
                                >
                                    Remove
                                </Button>
                            </Paper>
                        ))}
                    </Box>

                    <Paper
                        elevation={3}
                        sx={{
                            p: 2.5,
                            borderRadius: "10px",
                            bgcolor: "background.paper",
                            position: "sticky",
                            bottom: 0
                        }}
                    >
                        <Typography
                            variant="h5"
                            sx={{
                                textAlign: "center",
                                fontWeight: "bold",
                                mb: 2.5
                            }}
                        >
                            Total: ${total.toFixed(2)}
                        </Typography>

                        <Button
                            variant="contained"
                            color="primary"
                            endIcon={<PaymentIcon/>}
                            fullWidth
                            onClick={() => setIsPaymentOpen(true)}
                            sx={{
                                py: 1.5,
                                fontSize: "1rem",
                                fontWeight: "bold",
                                borderRadius: 1,
                                textTransform: "none"
                            }}
                        >
                            Proceed to Payment
                        </Button>
                    </Paper>
                </>
            )}

            {stripePromise && (
                <Elements stripe={stripePromise}>
                    <StripePaymentForm
                        isOpen={isPaymentOpen}
                        onClose={() => setIsPaymentOpen(false)}
                        cartItems={cart as CartItem[]}
                        total={total}
                        onSuccess={handlePaymentSuccess}
                    />
                </Elements>
            )}

            {/* Snackbar for success message */}
            <Snackbar
                open={snackbarOpen}
                autoHideDuration={3000} // Snackbar will disappear after 3 seconds
                onClose={handleSnackbarClose}
                anchorOrigin={{vertical: 'top', horizontal: 'center'}}
            >
                <Alert onClose={handleSnackbarClose} severity="success" sx={{width: '100%'}}>
                    Purchase successful! Redirecting to 'My Games'...
                </Alert>
            </Snackbar>
        </Box>
    );
};