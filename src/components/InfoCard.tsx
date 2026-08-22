type InfoCardType = {
    infoText: string,
    img: string,
}

export const InfoCard = (props: InfoCardType) => {

    return(
        
        <div className="InforCard">
            <img className="InfoCard-image" src={props.img} />
            <h3>{props.infoText}</h3>
        </div>
    );
};