import React from 'react';
import { NavLink } from 'react-router-dom';

export interface RouteType {
  link: string;
  title: string;
}

interface RouteProps {
  route: RouteType;
}

const Route = ({ route }: RouteProps) => {
  const { link, title } = route;
  return (
    <li className="route">
      <NavLink
        to={link}
        className={({ isActive }) => (isActive ? 'anchor-styles active' : 'anchor-styles')}
      >
        {title}
      </NavLink>
    </li>
  );
};

export default Route;
