import CommonComponent from "./CommonComponent.tsx"
import WorkingCommonComponent from "./WorkingCommonComponent.tsx"

function App() {
    return (
        <div>
            <p>this is something</p>
            <CommonComponent integer={1} />
            <CommonComponent integer={2} />
            <WorkingCommonComponent integer={1} />
            <WorkingCommonComponent integer={2} />
        </div>
    )
}

export default App
