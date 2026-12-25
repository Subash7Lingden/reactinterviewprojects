import Tooltip from ".";
import './tooltip.css';

function TooltipTest() {
  return (
    <div>
      <h1>ToolTips</h1>
      <Tooltip delay={1000} content={"Tooltip Content"} children={<p>Hover Me</p>} />
    </div>
  );
}

export default TooltipTest;
