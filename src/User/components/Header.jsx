import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import AdbIcon from '@mui/icons-material/Adb';
import { Link } from 'react-router-dom';
import { Link as ScrollLink } from "react-scroll";

const pages = ['Home', 'Gallery', 'Book Now', 'Blog', 'Contact'];

function Header() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };
  return (
    <div>
      <AppBar sx={{ backgroundColor: '#0b0c0f' }} position="static">
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            <Box component="img" src="https://png.pngtree.com/png-vector/20221121/ourmid/pngtree-golden-photography-camera-logo-png-image_6474113.png" alt="logo" sx={{ height: '50px', display: { xs: 'none', md: 'flex' } }} />
            <Typography
              variant="h6"
              noWrap
              component="a"
              href="#app-bar-with-responsive-menu"
              sx={{
                mr: 2,
                display: { xs: 'none', md: 'flex' },
                fontFamily: '"Passions Conflict", cursive',
                fontWeight: 400,
                color: 'inherit',
                textDecoration: 'none',
              }}
            >
              Studio Realms
            </Typography>

            <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
              <IconButton
                size="large"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleOpenNavMenu}
                color="inherit"
              >
                <MenuIcon />
              </IconButton>
              <Menu
                id="menu-appbar"
                anchorEl={anchorElNav}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'left',
                }}
                keepMounted
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'left',
                }}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                sx={{ display: { xs: 'block', md: 'none' } }}
              >
                {pages.map((page) => (
                  <MenuItem key={page} onClick={handleCloseNavMenu}>
                    <Typography sx={{
                      textAlign: 'center', textDecoration: "none",
                      color: "inherit",
                    }} component={Link} to={page == 'Home' ? '/' : page == 'Gallery' ? '/g' : page == 'Book Now' ? '/b' : page == 'Blog' ? '/bl' : page == 'Contact' ? '/c' : '*/'}>{page}</Typography>
                  </MenuItem>
                ))}
                <MenuItem onClick={handleCloseNavMenu}>
                  <Typography
                    component={Link}
                    to="/l"
                    sx={{
                      textAlign: "center",
                      width: "100%",
                      textDecoration: "none",
                      color: "inherit",
                    }}
                  >
                    Sign In
                  </Typography>
                </MenuItem>
              </Menu>
            </Box>
            <Box component='img' src='https://png.pngtree.com/png-vector/20221121/ourmid/pngtree-golden-photography-camera-logo-png-image_6474113.png' alt="logo" sx={{ height: '40px', display: { xs: 'flex', md: 'none' } }} />
            <Typography
              variant="h6"
              noWrap
              component="a"
              href="#app-bar-with-responsive-menu"
              sx={{
                ml: 0,
                display: { xs: 'flex', md: 'none' },
                fontFamily: '"Passions Conflict", cursive',
                fontWeight: 400,
                color: 'inherit',
                textDecoration: 'none',
              }}
            >
              Studio Realms
            </Typography>
            <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'center' }}>
              {pages.map((page) => (
                <Button
                  key={page}
                  component={Link}
                  to={page == 'Home' ? '/' : page == 'Gallery' ? '/g' : page == 'Book Now' ? '/b' : page == 'Blog' ? '/bl' : page == 'Contact' ? '/c' : '*/'}
                  onClick={handleCloseNavMenu}
                  sx={{ my: 2, color: 'white', display: 'block', mx: 3 }}
                >
                  {page}
                </Button>
              ))}
            </Box>
            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
              <Link to={'/l'}><Button variant='contained' sx={{ backgroundColor: '#d4af37', mr: 4 }}>Sign In</Button></Link>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
    </div>
  )
}

export default Header