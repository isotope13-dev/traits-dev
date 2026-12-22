#
# This file is part of Linux.Wifatch
#
# Copyright (c) 2013,2014,2015 The White Team <rav7teif@ya.ru>
#
# Linux.Wifatch is free software: you can redistribute it and/or modify
# it under the terms of the GNU General Public License as published by
# the Free Software Foundation, either version 3 of the License, or
# (at your option) any later version.

use ExtUtils::MakeMaker;

WriteMakefile(
	NAME         => 'bn',
	VERSION_FROM => 'bn.pm',
	OBJECT       => '$(BASEEXT)$(OBJ_EXT)',
);
