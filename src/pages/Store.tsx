import {Grid} from "@mui/material";
import {GameCard} from "../components/GameCard";
import games from "../model/Games.ts";
import {Game} from "../model/Game.ts";
import "./store.scss";

export const Store = () => {
    return (
        <div className="store-container">
            <Grid
                container
                spacing={3} // Adds space between grid items
                className="store-grid"
            >
                {games.map((game: Game) => (
                    <Grid
                        item
                        xs={12}
                        sm={6}
                        md={4}
                        lg={3}
                        key={game.id}
                    >
                        <GameCard game={game}/>
                    </Grid>
                ))}
            </Grid>
        </div>
    );
};