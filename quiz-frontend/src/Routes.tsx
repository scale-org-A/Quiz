import { BrowserRouter, Route, Switch } from "react-router-dom";
import Navbar from "./Navbar";
import QuizListView from "./Quizes";
import QuizView from "./Quiz";
import CreateQuiz from "./Quiz/CreateQuiz";

function Routes() {
    return (
        <BrowserRouter>
            <Navbar/>
            <Switch>
                <Route exact path='/quiz/:id'>
                    <QuizView/>
                </Route>
                <Route exact path='/'>
                    <QuizListView/>
                </Route>
                <Route exact path='/create'>
                    <CreateQuiz/>
                </Route>
                <Route exact path='/create/:id'>
                    <CreateQuiz/>
                </Route>
            </Switch>
        </BrowserRouter>
    )
}

export default Routes;
