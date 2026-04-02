import { createStore, useStore } from "zustand"

type IntegerStoreState = {
    integerArray: number[]
    append: (integer: number) => void
}

const integerStore = createStore<IntegerStoreState>()((set, get) => ({
    integerArray: [],
    append: (integer) => {
        const integerArray = [...get().integerArray, integer]
        set({ integerArray })
    },
}))

type CommonComponentProps = { integer: number }
const CommonComponent = ({ integer }: CommonComponentProps) => {
    const integerArray = useStore(integerStore, (state) => state.integerArray)
    const append = useStore(integerStore, (state) => state.append)
    return (
        <div style={{ border: "1px solid black" }}>
            <button onClick={() => append(integer)}>record</button>
            {JSON.stringify(integerArray)}
        </div>
    )
}

export default CommonComponent
