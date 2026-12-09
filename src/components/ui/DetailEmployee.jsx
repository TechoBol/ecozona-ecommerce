import styled from "styled-components";
import { theme } from "./Theme";

export const Wrapper = styled.div`
  padding: 24px;
  width: 100%;

  ${theme.media.tablet} {
    padding: 16px;
  }
`;

export const BackButton = styled.button`
  position: absolute;
  top: 20px;
  left: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: transparent;
  background: transparent;
  color: ${theme.colors.background};
  cursor: pointer;
  backdrop-filter: blur(4px);
  transition: background-color 0.15s ease, border-color 0.15s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.22);
    border-color: rgba(255, 255, 255, 0.5);
  }

  ${theme.media.tablet} {
    top: 16px;
    left: 16px;
  }
`;

export const Card = styled.div`
  background: ${theme.colors.background};
  border: 1px solid ${theme.colors.border};
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(13, 38, 17, 0.06);
  width: 100%;
`;

export const CoverBanner = styled.div`
  position: relative;
  min-height: 176px;
  display: flex;
  align-items: center;
  padding: 32px;

  background:
    radial-gradient(
      circle at 88% 20%,
      rgba(255, 255, 255, 0.14),
      transparent 26%
    ),
    radial-gradient(
      circle at 72% 90%,
      rgba(255, 255, 255, 0.08),
      transparent 30%
    ),
    linear-gradient(
      135deg,
      ${theme.colors.primary},
      ${theme.colors.secondary}
    );

  ${theme.media.tablet} {
    min-height: 210px;
    padding: 24px 20px;
  }
`;

export const HeaderRow = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  padding: 0 32px 22px;

  ${theme.media.tablet} {
    padding: 0 20px 18px;
  }
`;

export const IdentityBlock = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 16px;
`;

export const Avatar = styled.div`
  position: absolute;
  left: 32px;
  bottom: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 82px;
  height: 82px;
  border-radius: 20px;
  background: ${theme.colors.surface};
  color: ${theme.colors.primary};
  font-size: 27px;
  font-weight: 800;
  border: 4px solid rgba(255, 255, 255, 0.75);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);

  ${theme.media.tablet} {
    left: 20px;
  }
`;

export const NameBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-left: 102px;
  color: white;

  ${theme.media.tablet} {
    margin-left: 102px;
  }
`;

export const EmployeeName = styled.h1`
  margin: 0;
  font-size: 22px;
  line-height: 1.1;
  font-weight: 800;
  color: ${theme.colors.background};
`;

export const EmployeeRole = styled.span`
  font-size: 12px;
  color: rgba(255, 255, 255, 0.78);
`;

export const BadgeRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 3px;
`;

export const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 5px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.13);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: rgba(255, 255, 255, 0.92);
  font-size: 10px;
  font-weight: 700;
  backdrop-filter: blur(8px);
`;

export const ActionsRow = styled.div`
  display: flex;
  gap: 8px;

  margin-bottom: 2px;
`;

export const ActionCircle = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.12);
  color: ${theme.colors.background};
  cursor: pointer;
  backdrop-filter: blur(8px);

  transition:
    background 0.15s ease,
    transform 0.15s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.22);
    transform: translateY(-1px);
  }

  &:active {
    transform: scale(0.95);
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

export const Body = styled.div`
  padding: 0 32px 34px;

  ${theme.media.tablet} {
    padding: 0 20px 26px;
  }
`;

export const ErrorText = styled.p`
  text-align: center;
  color: ${theme.colors.textSecondary};
  padding: 40px 0;
`;

/* ---------- Edición inline ---------- */

export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
`;

export const FormField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  label {
    font-size: 12px;
    font-weight: 600;
    color: ${theme.colors.textSecondary};
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }

  input,
  select {
    padding: 10px 12px;
    border-radius: 10px;
    border: 1px solid ${theme.colors.border};
    background: ${theme.colors.background};
    color: ${theme.colors.text};
    font-size: 14px;

    &:focus {
      outline: none;
      border-color: ${theme.colors.primary};
    }
  }
`;

export const SaveButtonsRow = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 20px;
`;

export const PrimaryButton = styled.button`
  background: ${theme.colors.primary};
  color: ${theme.colors.background};
  border: none;
  padding: 10px 20px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;
  transition: opacity 0.15s ease;

  &:hover {
    opacity: 0.9;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const SecondaryButton = styled.button`
  background: ${theme.colors.surface};
  color: ${theme.colors.text};
  border: none;
  padding: 10px 20px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;

  &:hover {
    background: ${theme.colors.accentBg};
  }
`;