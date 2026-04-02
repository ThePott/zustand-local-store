import { createContext, ReactNode, useContext, useState } from "react"
import { type StateCreator, type StoreApi, createStore, useStore } from "zustand"

// NOTE: create 시점에서는 inner만 확정된 상황이다. passed 는 컴포넌트 만든 다음 컴포넌트에서 넘겨줘야 한다
// NOTE: createStore는 모든 것을 다 받은 상태에서 만들어야 하니, provider 안에 있어야 한다
// NOTE: provider 안에 있는 모든 자식들은 useLocalStore를 할 수 있어야 한다. -> Context에 store 넣기, context에 저장된 store로 useStore 호출하는 커스텀 후크 제작

const createLocalStore = <TPassedProps, TInnerProps>(
    innerInitializer: StateCreator<TPassedProps & TInnerProps, [], [], TInnerProps>,
) => {
    const LocalStoreContext = createContext<StoreApi<TPassedProps & TInnerProps> | null>(null)

    type LocalStoreProviderProps = {
        passedProps: TPassedProps
        children: ReactNode
    }
    const LocalStoreProvider = ({ passedProps, children }: LocalStoreProviderProps) => {
        const create = createStore<TPassedProps & TInnerProps>((...params) => ({
            ...innerInitializer(...params), // NOTE: set get을 쓰기 위해 그냥 props가 아니라 initializer를 사용한다
            ...passedProps,
        }))
        const [localStore, _setLocalStore] = useState(create)
        return <LocalStoreContext.Provider value={localStore}>{children}</LocalStoreContext.Provider>
    }

    const useLocalStore = <T,>(selectorFn: (state: TPassedProps & TInnerProps) => T) => {
        const localStore = useContext(LocalStoreContext)
        if (!localStore) throw new Error("---- 콘텍스트가 없어요!")

        return useStore(localStore, selectorFn)
    }

    return { useLocalStore, LocalStoreProvider }
}

export default createLocalStore
