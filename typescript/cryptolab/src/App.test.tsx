import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("CryptoLab user journeys", () => {
  it("navigates to the classical lab and produces a real SHA-256 digest", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole("link", { name: /try your first experiment/i }),
    );
    expect(
      screen.getByRole("heading", { name: /classical cryptography/i }),
    ).toBeInTheDocument();

    const message = screen.getByRole("textbox");
    await user.clear(message);
    await user.type(message, "abc");
    await user.click(screen.getByRole("button", { name: /generate digest/i }));

    await waitFor(() =>
      expect(screen.getByText(/ba7816bf8f01cfea/i)).toBeInTheDocument(),
    );
    expect(screen.getByText("Verified")).toBeInTheDocument();
  });

  it("completes and resets the bounded ML-KEM walkthrough", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(
      screen.getByRole("button", {
        name: /post-quantum.*quantum resistance.*lab 02/i,
      }),
    );
    await user.click(
      within(
        screen.getByRole("navigation", { name: /lesson sections/i }),
      ).getByRole("button", { name: /run/i }),
    );

    const next = screen.getByRole("button", { name: /generate keys/i });
    await user.click(next);
    expect(screen.getAllByText("Public key")).toHaveLength(2);
    await user.click(screen.getByRole("button", { name: /next step/i }));
    await user.click(screen.getByRole("button", { name: /next step/i }));
    await user.click(screen.getByRole("button", { name: /next step/i }));
    expect(screen.getByText("Secret match ✓")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^next step$/i })).toBeDisabled();

    await user.click(screen.getByRole("button", { name: /reset progress/i }));
    expect(screen.getByRole("heading", { name: "Learn" })).toBeInTheDocument();
  });

  it("surfaces the compatibility consequence of the PQC policy", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(
      screen.getByRole("button", {
        name: /crypto-agility.*policy & lifecycle.*lab 06/i,
      }),
    );
    await user.click(screen.getByRole("button", { name: /pqc experiment/i }));

    const paymentRow = screen.getByText("Payment Gateway").parentElement!;
    expect(within(paymentRow).getByText("Update required")).toBeInTheDocument();
    await user.click(
      screen.getByRole("button", { name: /apply policy & rotate keys/i }),
    );
    expect(
      screen.getByRole("button", { name: /keys rotated/i }),
    ).toBeInTheDocument();
  });

  it("filters discovery results by migration target", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(
      screen.getByRole("button", {
        name: /discovery & cbom.*know your estate.*lab 07/i,
      }),
    );
    await user.type(
      screen.getByRole("textbox", { name: /filter cryptographic assets/i }),
      "sha-256",
    );

    expect(screen.getByText("SHA-1 certificate chain")).toBeInTheDocument();
    expect(screen.queryByText("RSA-2048 signing key")).not.toBeInTheDocument();
  });
});
