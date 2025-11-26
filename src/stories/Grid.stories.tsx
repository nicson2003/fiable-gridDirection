import type { Meta, StoryObj } from "@storybook/react";
import { GridDirection } from "../components/GridDirection";
import { generateOptions } from "../utils/helper";

const meta: Meta<typeof GridDirection> = {
  title: "Components/GridDirection",
  component: GridDirection,
};

export default meta;
type Story = StoryObj<typeof GridDirection>;

export const Default: Story = { args: { input: "1,1 NORTH" } };
export const EdgeBottomLeft: Story = { args: { input: "0,0 SOUTH" } };
export const EdgeTopRight: Story = { args: { input: "4,4 WEST" } };
export const InvalidInput: Story = { args: { input: "10,10 NORTH" } };

const options = generateOptions(5);

export const AllOptions: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(5, 1fr)",
        gap: "16px",
      }}
    >
      {options.slice(0, 25).map((opt) => (
        <div key={opt}>
          <GridDirection input={opt} />
          <p style={{ textAlign: "center" }}>{opt}</p>
        </div>
      ))}
    </div>
  ),
};
