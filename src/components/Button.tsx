type ButtonComponentType = {
    buttonText: string;
}

export const ButtonComponent = (props: ButtonComponentType) => {

    return (
        <button>{props.buttonText}</button>

    );
};