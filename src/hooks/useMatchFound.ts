import {useEffect, useState} from 'react';
import {IMessage} from "@stomp/stompjs";

const useMatchFound = (client: any, isConnected: any,topic: string) => {

    const [matchUrl, setMatchUrl] = useState("");
    useEffect(() => {
        if (!client || !isConnected) return;

       client.subscribe(topic, (message: IMessage) => {
            if (message.body) {
                setMatchUrl(message.body);
            }
        });
    }, [client, isConnected,topic]);

    return matchUrl;
};

export default useMatchFound;
