import { createStore, useStore } from "zustand"
import { useState } from "react"

type IntegerStoreState = {
    integerArray: number[]
    append: (integer: number) => void
}

const createIntegerStore = () => {
    const integerStore = createStore<IntegerStoreState>()((set, get) => ({
        integerArray: [],
        append: (integer) => {
            const integerArray = [...get().integerArray, integer]
            set({ integerArray })
        },
    }))
    return integerStore
}

type WorkingCommonComponentProps = { integer: number }
const WorkingCommonComponent = ({ integer }: WorkingCommonComponentProps) => {
    const [integerStore, _setIntegerStore] = useState(createIntegerStore)
    const integerArray = useStore(integerStore, (state) => state.integerArray)
    const append = useStore(integerStore, (state) => state.append)
    return (
        <div style={{ border: "1px solid red" }}>
            <button onClick={() => append(integer)}>record</button>
            {JSON.stringify(integerArray)}
        </div>
    )
}

export default WorkingCommonComponent
