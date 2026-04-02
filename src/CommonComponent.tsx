type CommonComponentProps = {
    numberArray: number[]
}
const CommonComponent = ({ numberArray }: CommonComponentProps) => {
    return <div>{JSON.stringify(numberArray)}</div>
}

export default CommonComponent
