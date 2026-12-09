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
  height: 150px;
  background: linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.secondary});
`;


export const HeaderRow = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding: 0 32px;

  ${theme.media.tablet} {
    flex-direction: column;
    align-items: flex-start;
    padding: 0 20px;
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
  bottom: -44px;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 88px;
  height: 88px;
  border-radius: 50%;
  background: ${theme.colors.surface};
  color: ${theme.colors.primary};
  font-weight: 700;
  font-size: 30px;
  border: 4px solid ${theme.colors.background};

  ${theme.media.tablet} {
    left: 20px;
  }
`;

export const NameBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-bottom: 6px;
  margin-left: 104px; /* ancho del avatar (88px) + gap (16px) */

  ${theme.media.tablet} {
    margin-left: 0;
    margin-top: 52px; /* deja espacio para el avatar en mobile, donde se apila */
  }
`;

export const CustomerName = styled.h1`
  font-size: 21px;
  font-weight: 700;
  color: ${theme.colors.text};
  margin: 0;
`;

export const BusinessName = styled.span`
  font-size: 13px;
  color: ${theme.colors.textSecondary};
`;

export const BadgeRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 999px;
  background: ${theme.colors.accentBg};
  color: ${theme.colors.secondary};
  font-size: 12px;
  font-weight: 600;
`;

export const CustomerMeta = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
`;

export const CustomerMetaItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;

  font-size: 11px;

  color: ${theme.colors.textSecondary};
`;

export const CustomerMetaBadge = styled.span`
  display: inline-flex;
  align-items: center;

  padding: 4px 9px;

  border-radius: 999px;

  background: ${theme.colors.successBg};
  color: ${theme.colors.primary};

  font-size: 10px;
  font-weight: 700;
`;

export const ActionsRow = styled.div`
  display: flex;
  gap: 12px;
  padding-bottom: 6px;
`;

export const ActionCircle = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: none;
  background: ${theme.colors.accentBg};
  color: ${theme.colors.secondary};
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, transform 0.1s ease;

  &:hover {
    background-color: ${theme.colors.primary};
    color: ${theme.colors.background};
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
  padding: 24px 28px 36px;

  ${theme.media.tablet} {
    padding: 20px 16px 28px;
  }
`;

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  margin-bottom: 8px;

  ${theme.media.tablet} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const CustomerInfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  padding: 18px 0;

  border-bottom: 1px solid ${theme.colors.border};

  ${theme.media.tablet} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const CustomerInfoCard = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  min-width: 0;

  padding: 14px 16px;

  background: ${theme.colors.background};

  border: 1px solid ${theme.colors.border};
  border-radius: 14px;

  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-1px);

    box-shadow: 0 5px 16px rgba(13, 38, 17, 0.06);
  }
`;

export const CustomerInfoIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  width: 36px;
  height: 36px;

  border-radius: 10px;

  background: ${theme.colors.accentBg};
  color: ${theme.colors.primary};
`;

export const CustomerInfoContent = styled.div`
  min-width: 0;

  display: flex;
  flex-direction: column;
  gap: 3px;
`;

export const CustomerInfoLabel = styled.span`
  font-size: 10px;
  font-weight: 600;

  color: ${theme.colors.textSecondary};

  text-transform: uppercase;
  letter-spacing: 0.03em;
`;

export const CustomerInfoValue = styled.span`
  overflow: hidden;

  font-size: 13px;
  font-weight: 700;

  color: ${theme.colors.text};

  white-space: nowrap;
  text-overflow: ellipsis;
`;

export const StatCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 12px 16px;
  background: ${theme.colors.surface};
  border-radius: 12px;
`;

export const StatValue = styled.span`
  font-size: 16px;
  font-weight: 700;
  color: ${theme.colors.text};
`;

export const StatLabel = styled.span`
  font-size: 12px;
  color: ${theme.colors.textSecondary};
`;

export const SectionTitle = styled.h2`
  margin: 0;

  font-size: 12px;
  font-weight: 800;

  color: ${theme.colors.text};

  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

export const SectionSubtitle = styled.p`
  margin: 4px 0 0;

  font-size: 11px;

  color: ${theme.colors.textSecondary};
`;

export const SectionHeader = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;

  gap: 16px;

  margin: 28px 0 14px;
`;

export const SectionAction = styled.button`
  flex-shrink: 0;

  border: none;
  background: transparent;

  color: ${theme.colors.primary};

  font-size: 11px;
  font-weight: 700;

  cursor: pointer;

  padding: 4px 0;

  transition: opacity 0.15s ease;

  &:hover {
    opacity: 0.7;
  }
`;

export const NitGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
`;

export const NitCard = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 12px 14px;

  background: ${theme.colors.surface};

  border: 1px solid ${theme.colors.border};
  border-radius: 10px;
`;

export const NitNumber = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: ${theme.colors.text};

  letter-spacing: 0.01em;
`;

export const PrimaryTag = styled.span`
  font-size: 11px;
  font-weight: 700;
  color: ${theme.colors.primary};
  background: ${theme.colors.successBg};
  padding: 2px 8px;
  border-radius: 999px;
`;

export const ErrorText = styled.p`
  text-align: center;
  color: ${theme.colors.textSecondary};
  padding: 40px 0;
`;