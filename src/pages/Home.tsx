import React from 'react';
import WhatIsOn from "../components/WhatIsOn";
import Survey from "../components/Survey";
import CarerSession from "../components/CarerSession";
import WaterSafety from "../components/WaterSafety";

export const Home = () => {
    return (
        <>
            <WaterSafety />
            <CarerSession />
            <Survey />
            <WhatIsOn />
        </>
    );
}
