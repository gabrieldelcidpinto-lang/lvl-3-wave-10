type OptionComponentType = {
    optionText: string;
}

export const OptionComponent = (props: OptionComponentType) => {

    return (
        <option>{props.optionText}</option>
    );
};