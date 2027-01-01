import { Message, MessageText } from "@brifl/react";

export default function MessageFormatting() {
  return (
    <Message from="assistant" className="max-w-150">
      <MessageText>
        <h4>Budget</h4>
        <p>
          The total is <strong>€24,000</strong>, as in <a href="#budget">Budgets 2026</a>.
        </p>
        <table>
          <thead>
            <tr>
              <th scope="col">Part</th>
              <th scope="col">Cost</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Design</td>
              <td>€9,000</td>
            </tr>
            <tr>
              <td>Development</td>
              <td>€15,000</td>
            </tr>
          </tbody>
        </table>
        <ol>
          <li>Approve the budget.</li>
          <li>
            Save it as <code>budget.pdf</code>.
          </li>
        </ol>
      </MessageText>
    </Message>
  );
}
