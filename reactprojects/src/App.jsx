import "./App.css";
import PaginationTest from "./components/01.pagination/test";
import DigitalClock from "./components/02.digitalclock";
import StepProgressBarTest from "./components/03.setpprogressbar/test";
import RandomQuoteGenerator from "./components/04.randomquotegenerator";
import TooltipTest from "./components/05.tooltips/test";
import CurrencyConvertor from "./components/06.currencyconvertor";
import FilterProducts from "./components/07.filtercard";
import TipCalculator from "./components/08.tipcalculator";
import MusicPlayer from "./components/09.musicplayer";
import ProgressBar from "./components/10.customprogressbar";
import BMICalculator from "./components/11.bmicalculator";
import ButtonRippleEffect from "./components/12.buttonrippleeffect";
import DragAndDropFeature from "./components/13.draganddrop";
import FormValidation from "./components/14.formvalidation";
import FileUpload from "./components/15.fileuploadandpreview";
import Quiz from "./components/16.quizapp";
import NestedComments from "./components/17.nestedcomments";
import PdfViewer from "./components/18.pdfviewer";
import FireBaseTodo from "./components/19.firebasetodo";
import FirebaseAuth from "./components/20.firebaseauthapplication";
import DebounceApiCall from "./components/21.debounceapi";
import SortData from "./components/22.sortdata";

function App() {
  return (
    <div className="App">
      <h1 className="title">React JS Interview Projects</h1>
      <PaginationTest />
      <DigitalClock />
      <StepProgressBarTest />
      <RandomQuoteGenerator />
      <TooltipTest />
      <CurrencyConvertor />
      <FilterProducts />
      <TipCalculator />
      <MusicPlayer />
      <ProgressBar />
      <BMICalculator />
      <ButtonRippleEffect />
      <DragAndDropFeature />
      <FormValidation />
      <FileUpload />
      <Quiz />
      <NestedComments />
      <PdfViewer />
      <FireBaseTodo
        authInfo={{
        user: "Subash",
        email: "subash123@gmail.com",
        }}
      />
      <FirebaseAuth />
      <DebounceApiCall />
      <SortData />
    </div>
  );
}

export default App;
