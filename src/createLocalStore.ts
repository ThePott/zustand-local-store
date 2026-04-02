import { createContext } from "react"
import { type StateCreator, type StoreApi, createStore } from "zustand"

// NOTE: create 시점에서는 inner만 확정된 상황이다. passed 는 컴포넌트 만든 다음 컴포넌트에서 넘겨줘야 한다
// NOTE: createStore는 모든 것을 다 받은 상태에서 만들어야 하니, provider 안에 있어야 한다
// NOTE: provider 안에 있는 모든 자식들은 useLocalStore를 할 수 있어야 한다. -> Context에 store 넣기, context에 저장된 store로 useStore 호출하는 커스텀 후크 제작

const createLocalStore = <TPassedProps, TInnerProps>(
    innerInitializer: StateCreator<TPassedProps & TInnerProps, [], [], TInnerProps>,
) => {
    const LocalStoreContext = createContext<StoreApi<TPassedProps & TInnerProps> | null>(null)
    const LocalStoreProvider = ({children}: {children: ReactNod}) => {
        return <LocalStoreContext.>

    }

    return { useLocalStore, LocalStoreProvider }
}
